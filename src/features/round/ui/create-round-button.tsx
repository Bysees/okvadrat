import { Button } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'
import { createRoundStore } from '../model/create-round-store'

export const CreateRoundButton = observer(() => {
  const navigate = useNavigate()

  const { isCreating, createRound } = createRoundStore

  const handleCreateRound = async () => {
    const roundId = await createRound()

    if (roundId) {
      navigate(ROUTE_PATHS.ROUND_DETAIL(roundId))
    }
  }

  return (
    <Button variant='contained' onClick={handleCreateRound} disabled={isCreating}>
      {isCreating ? 'Создание...' : 'Создать раунд'}
    </Button>
  )
})
