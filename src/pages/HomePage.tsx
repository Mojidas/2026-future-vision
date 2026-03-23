import { projects, prototypes } from '@content'
import PrototypeIndex from '../components/local/PrototypeIndex'

export default function HomePage() {
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order)
  const sortedPrototypes = [...prototypes].sort((a, b) => a.order - b.order)

  return <PrototypeIndex projects={sortedProjects} prototypes={sortedPrototypes} />
}
