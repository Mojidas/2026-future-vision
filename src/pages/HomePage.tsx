import { prototypes } from '@content'
import PrototypeIndex from '../components/local/PrototypeIndex'

const sortedFlows = [...prototypes].sort((a, b) => a.order - b.order)

export default function HomePage() {
  return <PrototypeIndex flows={sortedFlows} />
}
