import { projects } from '@content'
import PrototypeIndex from '../components/local/PrototypeIndex'

export default function HomePage() {
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order)

  return <PrototypeIndex projects={sortedProjects} />
}
