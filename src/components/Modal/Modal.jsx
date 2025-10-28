import './Modal.css';

const Modal = ({ 
  isOpen = false,
  onClose,
  title,
  children,
  ...props 
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" {...props}>
        {title && (
          <div className="modal__header">
            <h2 className="modal__title">{title}</h2>
            {onClose && (
              <button className="modal__close" onClick={onClose}>
                ×
              </button>
            )}
          </div>
        )}
        <div className="modal__content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;