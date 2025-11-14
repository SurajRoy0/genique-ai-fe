'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Palette } from 'lucide-react'

const themes = [
  { name: '🌑 Magic Glass', className: 'theme-default' },
  { name: '🌿 Emerald Night', className: 'theme-green' },
  { name: '🌸 Blush Rose', className: 'theme-rose' },
  { name: '🔥 Crimson Night', className: 'theme-red' },
  { name: '🌙 Lunar Gold', className: 'theme-lunar' },
  { name: '🌊 Magical Dawn', className: 'theme-dawn' },
];



const ThemeSwitcher = () => {
  const { setTheme, theme: activeTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Palette className="w-4 h-4" />
          Theme
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.className}
            onClick={() => setTheme(t.className || 'default')}
            className={activeTheme === (t.className || 'default') ? 'bg-primary/10 font-semibold' : ''}
          >
            {t.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default ThemeSwitcher
