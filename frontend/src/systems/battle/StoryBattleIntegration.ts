import type { StoryNode } from '../../components/story/StoryNavigator';
import { BattleManager, BattleResult } from './BattleManager';
import { Combatant, BattleConfig, BattleAction } from './types';
import { playerToCombatant, createLocationEnemy } from './factory';
import { player, decrementBattleEnhancements } from '../../store/player';
import { persistence } from '../../store/persistence';

export interface BattleStoryNode extends StoryNode {
  battleState?: {
    manager: BattleManager;
    currentEnemy: Combatant;
    isDefending: boolean;
    turnCount: number;
  };
  uiEnhancements?: {
    statusBars?: Array<{
      id: string;
      label: string;
      current: number;
      max: number;
      color: string;
      animate?: boolean;
    }>;
    effects?: string[];
  };
}

export class StoryBattleIntegration {
  private battleManager: BattleManager;
  private playerCombatant: Combatant;
  private enemyCombatant: Combatant;
  private isDefending = false;
  private turnCount = 0;
  
  constructor(enemyOverride?: Combatant) {
    this.playerCombatant = playerToCombatant(player);
    this.enemyCombatant = enemyOverride || createLocationEnemy(player.location);
    
    const config: BattleConfig = {
      allowFlee: true,
      allowItems: false,
      onBattleEnd: (state) => {
        // Sync player stats back
        const playerState = state.allies.find(a => a.id === 'player');
        if (playerState) {
          player.bar.hp = Math.max(0, playerState.stats.hp);
          player.bar.mp = Math.max(0, playerState.stats.mp);
          persistence.save();
        }
      }
    };
    
    this.battleManager = new BattleManager(config);
    // Pass combatants with initialized buffs/debuffs arrays
    this.playerCombatant.buffs = this.playerCombatant.buffs || [];
    this.playerCombatant.debuffs = this.playerCombatant.debuffs || [];
    this.enemyCombatant.buffs = this.enemyCombatant.buffs || [];
    this.enemyCombatant.debuffs = this.enemyCombatant.debuffs || [];
    
    this.battleManager.startBattle([this.playerCombatant], [this.enemyCombatant]);
  }
  
  public createCombatNode(): BattleStoryNode {
    const state = this.battleManager.getCurrentState();
    const enemy = state.enemies[0];
    const playerState = state.allies[0];
    
    // Check battle end conditions
    if (this.battleManager.getBattleStatus() === 'victory') {
      return this.createVictoryNode();
    }
    
    if (this.battleManager.getBattleStatus() === 'defeat') {
      return this.createDefeatNode();
    }
    
    if (this.battleManager.getBattleStatus() === 'escaped') {
      return this.createEscapeNode();
    }
    
    // Get tactical analysis for fleeing
    const fleeAnalysis = this.getFleeAnalysis(playerState, enemy);
    
    // Battle continues
    return {
      id: 'combat',
      text: `**${enemy.name}** stands before you, weapon raised!
    
*Enemy HP: ${enemy.stats.hp}/${enemy.stats.maxHp}*

${fleeAnalysis}

What will you do?

[action]`,
      choices: {
        action: this.getAvailableActions(playerState)
      },
      uiEnhancements: {
        statusBars: [
          {
            id: 'enemy-hp',
            label: enemy.name,
            current: enemy.stats.hp,
            max: enemy.stats.maxHp,
            color: 'red',
            animate: true
          }
        ]
      },
      next: (choices) => this.processPlayerAction(choices)
    };
  }
  
  private getAvailableActions(playerState: Combatant): string[] {
    const actions = [
      '[Attack] Strike with your weapon',
      '[Defend] Brace for impact'
    ];
    
    if (playerState.stats.mp >= 5) {
      actions.push('[Magic] Cast a spell (5 MP)');
    } else {
      actions.push('[Magic] Cast a spell (Not enough MP!)');
    }
    
    // Check for consumable items
    const hasHealthPotion = player.inventory.some(i => i.id === 'health_potion' && i.quantity > 0);
    const hasManaPotion = player.inventory.some(i => i.id === 'mana_potion' && i.quantity > 0);
    
    if (hasHealthPotion || hasManaPotion) {
      const potions = [];
      if (hasHealthPotion) potions.push('Health');
      if (hasManaPotion) potions.push('Mana');
      actions.push(`[Item] Use potion (${potions.join('/')})`);
    }
    
    actions.push('[Flee] Try to escape');
    
    return actions;
  }
  
  private getFleeAnalysis(playerState: Combatant, enemyState: Combatant): string {
    const escapeChance = playerState.stats.agi / (playerState.stats.agi + enemyState.stats.agi);
    const hpPercent = (playerState.stats.hp / playerState.stats.maxHp) * 100;
    
    let analysis = "";
    
    // Calculate risk level
    if (hpPercent < 30) {
      if (escapeChance > 0.7) {
        analysis = "*Your instincts whisper: 'Running might save you. Your agility gives you good odds.'*";
      } else if (escapeChance > 0.5) {
        analysis = "*Your mind races: 'Dangerous to flee with such wounds, but staying might be worse...'*";
      } else {
        analysis = "*Your body screams danger: 'Too wounded to run fast. They'll strike you down if you turn your back!'*";
      }
    } else if (hpPercent < 50) {
      if (escapeChance > 0.7) {
        analysis = "*You think quickly: 'Still strong enough to escape cleanly. No shame in living to fight another day.'*";
      } else if (escapeChance > 0.5) {
        analysis = "*You weigh your options: 'Risky, but manageable. The enemy isn't much faster than you.'*";
      } else {
        analysis = "*Your warrior instinct warns: 'They're too fast. Stand and fight while you still have strength.'*";
      }
    } else {
      if (escapeChance > 0.7) {
        analysis = "*You assess calmly: 'Easy escape if needed, but you're strong enough to fight.'*";
      } else if (escapeChance > 0.5) {
        analysis = "*You consider: 'Could escape, but why flee when victory is within reach?'*";
      } else {
        analysis = "*Your pride speaks: 'Their speed would humiliate you. Better to face them with honor.'*";
      }
    }
    
    // Add specific warnings for very low escape chance
    if (escapeChance < 0.3 && hpPercent < 40) {
      analysis += "\n*WARNING: Fleeing now could be fatal!*";
    } else if (escapeChance < 0.4) {
      analysis += "\n*(Escape chance seems low...)*";
    } else if (escapeChance > 0.6) {
      analysis += "\n*(Your agility should let you escape...)*";
    }
    
    // Add race-specific thoughts
    const raceThoughts: Record<string, string> = {
      'Orc': "\n*Your orcish blood boils at the thought of retreat...*",
      'Elf': "\n*Your elven grace could carry you swiftly away...*",
      'Dwarf': "\n*Dwarven stubbornness makes retreat distasteful...*",
      'Halfling': "\n*Your halfling instincts know when discretion beats valor...*",
      'Human': "\n*You weigh the tactical merits of withdrawal...*",
      'Goblin': "\n*Goblin cunning suggests survival over glory...*",
      'Troll': "\n*Your regeneration might handle more punishment...*",
      'Dragonborn': "\n*Draconic pride wars with practical survival...*"
    };
    
    const playerRace = player.race || 'Unknown';
    if (raceThoughts[playerRace]) {
      analysis += raceThoughts[playerRace];
    }
    
    return analysis;
  }
  
  private processPlayerAction(choices: Record<string, string>): BattleStoryNode {
    const actionChoice = choices.action;
    let action: BattleAction | null = null;
    let playerNarrative = '';
    const state = this.battleManager.getCurrentState();
    const playerState = state.allies[0];
    
    if (actionChoice.includes('[Attack]')) {
      action = {
        type: 'attack',
        actorId: 'player',
        targetIds: [this.enemyCombatant.id]
      };
    } else if (actionChoice.includes('[Defend]')) {
      action = {
        type: 'defend',
        actorId: 'player',
        targetIds: ['player']
      };
      this.isDefending = true;
    } else if (actionChoice.includes('[Magic]')) {
      if (actionChoice.includes('Not enough MP')) {
        // Can't cast spell without MP
        playerNarrative = "You don't have enough MP to cast a spell!";
      } else {
        // Use the basic spell skill
        action = {
          type: 'skill',
          actorId: 'player',
          targetIds: [this.enemyCombatant.id],
          skillId: 'basic_spell'
        };
      }
    } else if (actionChoice.includes('[Item]')) {
      // Simple item usage - prioritize health if low HP
      const needsHealth = playerState.stats.hp < playerState.stats.maxHp * 0.5;
      const hasHealthPotion = player.inventory.some(i => i.id === 'health_potion' && i.quantity > 0);
      const hasManaPotion = player.inventory.some(i => i.id === 'mana_potion' && i.quantity > 0);
      
      if (needsHealth && hasHealthPotion) {
        // Use health potion
        const potion = player.inventory.find(i => i.id === 'health_potion');
        if (potion && potion.quantity > 0) {
          potion.quantity--;
          playerState.stats.hp = Math.min(playerState.stats.hp + 30, playerState.stats.maxHp);
          player.bar.hp = playerState.stats.hp;
          playerNarrative = "You drink a health potion, restoring **30 HP**!";
          if (potion.quantity <= 0) {
            player.inventory = player.inventory.filter(i => i.id !== 'health_potion');
          }
        }
      } else if (hasManaPotion) {
        // Use mana potion
        const potion = player.inventory.find(i => i.id === 'mana_potion');
        if (potion && potion.quantity > 0) {
          potion.quantity--;
          playerState.stats.mp = Math.min(playerState.stats.mp + 20, playerState.stats.maxMp);
          player.bar.mp = playerState.stats.mp;
          playerNarrative = "You drink a mana potion, restoring **20 MP**!";
          if (potion.quantity <= 0) {
            player.inventory = player.inventory.filter(i => i.id !== 'mana_potion');
          }
        }
      } else if (hasHealthPotion) {
        // Use health potion even if not critical
        const potion = player.inventory.find(i => i.id === 'health_potion');
        if (potion && potion.quantity > 0) {
          potion.quantity--;
          const healAmount = Math.min(30, playerState.stats.maxHp - playerState.stats.hp);
          playerState.stats.hp += healAmount;
          player.bar.hp = playerState.stats.hp;
          playerNarrative = `You drink a health potion, restoring **${healAmount} HP**!`;
          if (potion.quantity <= 0) {
            player.inventory = player.inventory.filter(i => i.id !== 'health_potion');
          }
        }
      }
      persistence.save();
    } else if (actionChoice.includes('[Flee]')) {
      action = {
        type: 'flee',
        actorId: 'player',
        targetIds: []
      };
    } else {
      // Invalid action, try again
      playerNarrative = "You hesitate, unsure what to do!";
    }
    
    let enemyNarrative = '';
    const effects: string[] = [];
    let failedFlee = false;
    
    if (action) {
      const result = this.battleManager.processAction(action);
      playerNarrative = result.narrative;
      effects.push(...result.uiData.effects);
      
      // Check if flee failed
      if (action.type === 'flee' && this.battleManager.getBattleStatus() === 'ongoing') {
        failedFlee = true;
      }
      
      // Enemy counter-attack if battle continues
      if (this.battleManager.getBattleStatus() === 'ongoing' && action.type !== 'flee') {
        const enemyAction = this.getEnemyAction(failedFlee);
        const enemyResult = this.battleManager.processAction(enemyAction);
        
        // Apply defend modifier if active
        if (this.isDefending && enemyAction.type === 'attack') {
          const state = this.battleManager.getCurrentState();
          const playerState = state.allies[0];
          const damage = Math.floor((enemyResult.uiData.statusBars.find(
            bar => bar.id === 'player'
          )?.changed || 0) / 2);
          
          enemyNarrative = enemyResult.narrative.replace(
            /for \*\*(\d+)\*\* damage/,
            `for **${Math.abs(damage)}** damage (reduced by defending)`
          );
        } else if (failedFlee) {
          // Enemy gets advantage after failed flee
          enemyNarrative = "\n\n" + enemyResult.narrative + "\n*The enemy takes advantage of your failed escape attempt!*";
        } else {
          enemyNarrative = enemyResult.narrative;
        }
        
        effects.push(...enemyResult.uiData.effects);
      }
    }
    
    // Reset defending status
    this.isDefending = false;
    this.turnCount++;
    
    // Build combat log and continue
    const combatLog = playerNarrative + (enemyNarrative ? '\n\n' + enemyNarrative : '');
    const nextNode = this.createCombatNode();
    
    return {
      ...nextNode,
      text: combatLog + '\n\n---\n\n' + nextNode.text,
      uiEnhancements: {
        ...nextNode.uiEnhancements,
        effects
      }
    };
  }
  
  private getEnemyAction(hasAdvantage: boolean = false): BattleAction {
    // Simple AI: Attack most of the time, occasionally use special moves
    const state = this.battleManager.getCurrentState();
    const enemy = state.enemies[0];
    
    if (!enemy) {
      return { type: 'attack', actorId: '', targetIds: [] };
    }
    
    // Basic aggressive AI - attacks more aggressively if has advantage
    return {
      type: 'attack',
      actorId: enemy.id,
      targetIds: ['player']
    };
  }
  
  private createVictoryNode(): BattleStoryNode {
    // Decrement battle-limited enhancements after battle
    decrementBattleEnhancements();
    
    const goldReward = 20 + Math.floor(Math.random() * 30);
    player.gold += goldReward;
    persistence.save();
    
    return {
      id: 'victory',
      text: `You have defeated **${this.enemyCombatant.name}**!
    
The hostile figure collapses, their weapon clattering to the ground. As the adrenaline fades, you notice a pouch of gold coins fall from their belt.

*You gained **${goldReward}** gold!*
*Current gold: **${player.gold}***

The path ahead is now clear. You take a moment to catch your breath before continuing your journey.`,
      uiEnhancements: {
        effects: ['victory_fanfare']
      }
    };
  }
  
  private createDefeatNode(): BattleStoryNode {
    // Decrement battle-limited enhancements after battle
    decrementBattleEnhancements();
    
    player.bar.hp = 25;
    player.gold = Math.floor(player.gold / 2);
    persistence.save();
    
    return {
      id: 'defeat',
      text: `You have been defeated...
    
As darkness claims your vision, the System's interface flickers desperately. Your HP reaches zero, and consciousness fades.

But this is not the end. The divine powers that brought you back once stir again, pulling you from the brink...

*You awaken at a nearby sanctuary, wounded but alive.*
*Your HP has been restored to 25.*
*You lost half your gold.*`,
      uiEnhancements: {
        effects: ['defeat_fade']
      },
      next: () => ({
        id: 'revive',
        text: `You find yourself in a small shrine, bandaged and recovering. A mysterious figure in robes nods at you before disappearing into mist.

The one who attacked you is long gone, but you've learned a valuable lesson about the dangers of this world.

Time to be more cautious going forward.`
      })
    };
  }
  
  private createEscapeNode(): BattleStoryNode {
    return {
      id: 'escape',
      text: `You successfully escape from combat!
    
Using your agility, you dart away from **${this.enemyCombatant.name}**, weaving through obstacles until you're certain they're no longer pursuing you.

Your heart pounds as you catch your breath in a safe spot. Sometimes, discretion is the better part of valor.

*You escaped with ${player.bar.hp} HP remaining.*`,
      uiEnhancements: {
        effects: ['escape_dust']
      }
    };
  }
}