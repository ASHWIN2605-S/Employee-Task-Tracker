import { Home, User, Briefcase, FileText } from 'lucide-react'
import { NavBar } from "./tubelight-navbar"

export function NavBarDemo() {
  const navItems = [
    { name: 'Home', url: '/admin/dashboard', icon: Home },
    { name: 'Employees', url: '/admin/employees', icon: User },
    { name: 'Tasks', url: '/admin/tasks', icon: Briefcase },
    { name: 'Settings', url: '/admin/settings', icon: FileText }
  ]

  return <NavBar items={navItems} />
}
