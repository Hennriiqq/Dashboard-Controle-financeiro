import Modal from '../ui/Modal'
import TransactionForm from './TransactionForm'

function TransactionModal({
  transaction,
  defaultType = 'expense',
  onClose,
  onSubmit,
}) {
  return (
    <Modal
      title={transaction ? 'Editar transação' : 'Nova transação'}
      description="Preencha os dados abaixo para registrar a movimentação."
      onClose={onClose}
    >
      <TransactionForm
        transaction={transaction}
        defaultType={defaultType}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}

export default TransactionModal
