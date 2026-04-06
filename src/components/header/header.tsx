import { ModeToggle } from "@/components/Theme/toggle"

export const Header = () => {
  return (
    <div className="flex justify-between">
      Karl Party
      <ModeToggle />
    </div>
  )
}