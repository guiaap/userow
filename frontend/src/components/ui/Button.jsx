function Button({ text, onClick, disabled=false }) {

    return (
        <button 
            type="submit"
            onClick={onClick}
            disabled={disabled}
            className="
                p-2 my-1
                rounded-md 
                bg-(--color-primary)
                transition-colors duration-300
                hover:bg-(--color-primary-hover)
                cursor-pointer
             "
        >
            {text}
        </button>
    );
}

export default Button;