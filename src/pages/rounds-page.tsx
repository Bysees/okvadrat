import { RoundCardItem } from 'entities/round'

const RoundsPage = () => {
  return (
    <div>
      <RoundCardItem
        round={{
          id: '1',
          startTime: '2025-01-01',
          endTime: '2025-01-01',
          totalScore: 100,
          createdAt: '2025-01-01'
        }}
      />
    </div>
  )
}

export default RoundsPage
