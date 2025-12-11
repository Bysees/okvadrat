import { Button } from '@mui/material'
import { roundsStore } from 'entities/round'
import { observer } from 'mobx-react-lite'
import { useNavigate } from 'react-router'
import { ROUTE_PATHS } from 'shared/constants'

// TODO: Возможно сделать отдельный store для кнопки создания раунда
export const CreateRoundButton = observer(() => {
  const navigate = useNavigate()

  const { isCreating, createRound } = roundsStore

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
