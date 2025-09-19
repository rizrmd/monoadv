import { 
  BattleState, 
  BattleAction, 
  Combatant, 
  BattleConfig, 
  BattleLogEntry,
  DamageCalculation,
  HealCalculation,
  Buff,
  Debuff,
  BattleRewards
} from './types';

export interface BattleResult {
  narrative: string;
  combatLog: string[];
  uiData: {
    statusBars: Array<{
      id: string;
      current: number;
      max: number;
      changed?: number;
    }>;
    effects: string[];
  };
}

export class BattleManager {
  private state: BattleState;
  private config: BattleConfig;
  
  constructor(config: BattleConfig) {
    this.config = config;
    this.state = this.initializeBattleState();
  }
  
  private initializeBattleState(): BattleState {
    return {
      id: `battle_${Date.now()}`,
      turn: 0,
      phase: 'start',
      allies: [],
      enemies: [],
      turnOrder: [],
      currentTurnIndex: 0,
      battleLog: [],
      status: 'ongoing'
    };
  }
  
  public startBattle(allies: Combatant[], enemies: Combatant[]): void {
    this.state.allies = allies;
    this.state.enemies = enemies;
    this.state.turnOrder = this.calculateTurnOrder();
    this.state.phase = 'player_turn';
    
    if (this.config.onBattleStart) {
      this.config.onBattleStart(this.state);
    }
    
    this.addLogEntry({
      turn: 0,
      message: 'Battle begins!',
      type: 'system'
    });
  }
  
  private calculateTurnOrder(): string[] {
    const allCombatants = [...this.state.allies, ...this.state.enemies];
    return allCombatants
      .sort((a, b) => b.stats.agi - a.stats.agi)
      .map(c => c.id);
  }
  
  public processAction(action: BattleAction): BattleResult {
    const actor = this.findCombatant(action.actorId);
    const targets = action.targetIds.map(id => this.findCombatant(id)).filter(Boolean);
    
    if (!actor) {
      return this.createErrorResult('Invalid actor');
    }
    
    let narrative = '';
    const combatLog: string[] = [];
    const uiData = this.getCurrentUIData();
    const effects: string[] = [];
    
    switch (action.type) {
      case 'attack':
        const attackResult = this.performAttack(actor, targets[0]);
        narrative = attackResult.narrative;
        if (attackResult.damage > 0) {
          effects.push('damage_flash');
          uiData.statusBars.find(bar => bar.id === targets[0].id)!.changed = -attackResult.damage;
        }
        break;
        
      case 'defend':
        narrative = `${actor.name} raises their guard, reducing incoming damage by half.`;
        this.applyBuff(actor, this.createDefendBuff());
        effects.push('shield_up');
        break;
        
      case 'skill':
        if (!action.skillId) break;
        const skill = actor.skills?.find(s => s.id === action.skillId);
        if (!skill) break;
        
        const skillResult = this.performSkill(actor, skill, targets);
        narrative = skillResult.narrative;
        effects.push(...skillResult.effects);
        break;
        
      case 'flee':
        const fleeResult = this.attemptFlee(actor);
        narrative = fleeResult.narrative;
        if (fleeResult.success) {
          this.state.status = 'escaped';
        } else if (fleeResult.punishment) {
          // Add damage flash and update UI for punishment damage
          effects.push('damage_flash');
          const actorBar = uiData.statusBars.find(bar => bar.id === actor.id);
          if (actorBar) {
            actorBar.changed = -fleeResult.punishment;
          }
        }
        break;
    }
    
    // Process status effects
    this.processStatusEffects();
    
    // Check for defeated combatants
    this.checkDefeatedCombatants();
    
    // Check victory/defeat conditions
    this.checkBattleEnd();
    
    // Update UI data
    const updatedUIData = this.getCurrentUIData();
    
    return {
      narrative,
      combatLog,
      uiData: {
        ...updatedUIData,
        effects
      }
    };
  }
  
  private performAttack(attacker: Combatant, defender: Combatant): { narrative: string; damage: number } {
    const damage = this.calculatePhysicalDamage(attacker.stats.str, defender.stats.agi);
    
    if (damage === 0) {
      return {
        narrative: `${attacker.name} swings at ${defender.name}, but they dodge!`,
        damage: 0
      };
    }
    
    defender.stats.hp -= damage;
    
    return {
      narrative: `${attacker.name} strikes ${defender.name} for **${damage}** damage!`,
      damage
    };
  }
  
  private calculatePhysicalDamage(attackerStr: number, defenderAgi: number): number {
    const baseDamage = attackerStr * 2;
    const dodgeChance = defenderAgi / 100;
    
    if (Math.random() < dodgeChance) {
      return 0; // Dodged
    }
    
    const variance = 0.8 + Math.random() * 0.4; // 80% to 120%
    return Math.floor(baseDamage * variance);
  }
  
  private performSkill(caster: Combatant, skill: any, targets: Combatant[]): { narrative: string; effects: string[] } {
    const effects: string[] = [];
    let narrative = `${caster.name} uses ${skill.name}!`;
    
    // Deduct cost
    if (skill.cost.mp) {
      caster.stats.mp -= skill.cost.mp;
    }
    
    // Apply damage
    if (skill.effect.damage) {
      targets.forEach(target => {
        const damage = this.calculateSkillDamage(skill.effect.damage, caster);
        target.stats.hp -= damage;
        narrative += `\n${target.name} takes **${damage}** damage!`;
        effects.push('magic_burst');
      });
    }
    
    // Apply healing
    if (skill.effect.heal) {
      targets.forEach(target => {
        const heal = this.calculateHealing(skill.effect.heal, caster);
        target.stats.hp = Math.min(target.stats.hp + heal, target.stats.maxHp);
        narrative += `\n${target.name} heals for **${heal}** HP!`;
        effects.push('heal_sparkle');
      });
    }
    
    return { narrative, effects };
  }
  
  private calculateSkillDamage(calc: DamageCalculation, caster: Combatant): number {
    let damage = calc.baseDamage;
    
    if (calc.scaling.str) damage += caster.stats.str * calc.scaling.str;
    if (calc.scaling.int) damage += caster.stats.int * calc.scaling.int;
    if (calc.scaling.agi) damage += caster.stats.agi * calc.scaling.agi;
    
    const variance = 1 - calc.variance/2 + Math.random() * calc.variance;
    return Math.floor(damage * variance);
  }
  
  private calculateHealing(calc: HealCalculation, caster: Combatant): number {
    let heal = calc.baseHeal;
    
    if (calc.scaling.int) heal += caster.stats.int * calc.scaling.int;
    if (calc.scaling.vit) heal += caster.stats.vit * calc.scaling.vit;
    
    const variance = 1 - calc.variance/2 + Math.random() * calc.variance;
    return Math.floor(heal * variance);
  }
  
  private attemptFlee(combatant: Combatant): { success: boolean; narrative: string; punishment?: number } {
    if (!this.config.allowFlee) {
      return {
        success: false,
        narrative: "There's no escape from this battle!"
      };
    }
    
    const enemyAgi = Math.max(...this.state.enemies.map(e => e.stats.agi));
    const escapeChance = combatant.stats.agi / (combatant.stats.agi + enemyAgi);
    
    if (Math.random() < escapeChance) {
      return {
        success: true,
        narrative: `${combatant.name} successfully escapes from combat!`
      };
    }
    
    // Failed escape - take extra damage from opportunity attack
    const punishmentDamage = Math.floor(5 + Math.random() * 10); // 5-15 damage
    combatant.stats.hp -= punishmentDamage;
    
    return {
      success: false,
      narrative: `${combatant.name} tries to flee, but can't escape! The enemy strikes your exposed back for **${punishmentDamage}** damage!`,
      punishment: punishmentDamage
    };
  }
  
  private createDefendBuff(): Buff {
    return {
      id: 'defend',
      name: 'Defending',
      duration: 1,
      effect: {
        type: 'special',
        specialEffect: () => {} // Handled in damage calculation
      },
      stackable: false
    };
  }
  
  private applyBuff(target: Combatant, buff: Buff): void {
    const existing = target.buffs.find(b => b.id === buff.id);
    
    if (existing && buff.stackable) {
      existing.currentStacks = Math.min(
        (existing.currentStacks || 1) + 1,
        buff.maxStacks || 999
      );
      existing.duration = Math.max(existing.duration, buff.duration);
    } else if (!existing) {
      target.buffs.push({ ...buff, currentStacks: 1 });
    }
  }
  
  private processStatusEffects(): void {
    const allCombatants = [...this.state.allies, ...this.state.enemies];
    
    allCombatants.forEach(combatant => {
      // Process buffs
      combatant.buffs = combatant.buffs.filter(buff => {
        buff.duration--;
        return buff.duration > 0;
      });
      
      // Process debuffs  
      combatant.debuffs = combatant.debuffs.filter(debuff => {
        debuff.duration--;
        return debuff.duration > 0;
      });
    });
  }
  
  private checkDefeatedCombatants(): void {
    this.state.enemies = this.state.enemies.filter(e => e.stats.hp > 0);
    this.state.allies = this.state.allies.filter(a => a.stats.hp > 0);
  }
  
  private checkBattleEnd(): void {
    if (this.state.enemies.length === 0) {
      this.state.status = 'victory';
    } else if (this.state.allies.length === 0) {
      this.state.status = 'defeat';
    }
    
    if (this.config.victoryCondition && this.config.victoryCondition(this.state)) {
      this.state.status = 'victory';
    }
    
    if (this.config.defeatCondition && this.config.defeatCondition(this.state)) {
      this.state.status = 'defeat';
    }
  }
  
  private findCombatant(id: string): Combatant | undefined {
    return [...this.state.allies, ...this.state.enemies].find(c => c.id === id);
  }
  
  private getCurrentUIData() {
    const statusBars = [];
    
    for (const ally of this.state.allies) {
      statusBars.push({
        id: ally.id,
        current: ally.stats.hp,
        max: ally.stats.maxHp
      });
    }
    
    for (const enemy of this.state.enemies) {
      statusBars.push({
        id: enemy.id,
        current: enemy.stats.hp,
        max: enemy.stats.maxHp
      });
    }
    
    return { statusBars, effects: [] };
  }
  
  private createErrorResult(message: string): BattleResult {
    return {
      narrative: message,
      combatLog: [],
      uiData: this.getCurrentUIData()
    };
  }
  
  private addLogEntry(entry: BattleLogEntry): void {
    this.state.battleLog.push(entry);
  }
  
  public getCurrentState(): BattleState {
    return { ...this.state };
  }
  
  public getBattleStatus(): 'ongoing' | 'victory' | 'defeat' | 'escaped' {
    return this.state.status;
  }
  
  public getRewards(): BattleRewards | undefined {
    return this.state.rewards;
  }
}