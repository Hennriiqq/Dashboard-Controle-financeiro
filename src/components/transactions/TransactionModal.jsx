import Modal from '../ui/Modal'
import TransactionForm from './TransactionForm'

function TransactionModal({ transaction, onClose, onSubmit }) {
  return (
    <Modal
      title={transaction ? 'Editar transação' : 'Nova transação'}
      description="Preencha os dados abaixo para registrar a movimentação."
      onClose={onClose}
    >
      <TransactionForm
        transaction={transaction}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}

export default TransactionModal
