
interface SingleChoiceProps {
  choiceId: string;
  choiceText: string;
  onEdit: (choiceId: string) => void;
}

const SingleChoice: React.FC<SingleChoiceProps> = (props) => {
  return (
    <span
      onMouseDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        props.onEdit(props.choiceId);
      }}
      className="cursor-pointer border-b-2 border-solid border-white text-white hover:bg-white hover:text-black transition-all duration-200"
      style={{ padding: "0 2px", pointerEvents: "auto" }}
    >
      {props.choiceText}
    </span>
  );
};

export default SingleChoice;