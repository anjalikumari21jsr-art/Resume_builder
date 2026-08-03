function AIButton({ onClick }) {
  return (
    <button
      className="btn btn-primary"
      onClick={onClick}
    >
      🤖 Generate with AI
    </button>
  );
}

export default AIButton;