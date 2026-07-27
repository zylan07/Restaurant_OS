import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { AlertTriangle } from 'lucide-react';

const DeleteDialog = ({ isOpen, onClose, onConfirm, title = 'Confirm Deletion', description = 'Are you sure you want to delete this resource? This action cannot be undone.', isLoading = false }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      maxWidth="max-w-md"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" onClick={onConfirm} isLoading={isLoading}>
            Delete Item
          </Button>
        </>
      }
    >
      <div className="flex items-start space-x-4">
        <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-900/80 flex items-center justify-center text-rose-400 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteDialog;
