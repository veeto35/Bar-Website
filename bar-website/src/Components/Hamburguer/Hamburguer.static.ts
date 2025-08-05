export interface ComponentProps {
  isToggled: React.ComponentState
  onClick?: React.MouseEventHandler<SVGElement> | undefined
  color?: string
  width?: number
  height?: number
  rounded?: boolean
  strokeWidth?: number
  slick?: boolean
  reverse?: boolean
  rotate?: number
  innerlineSpeed?: number
  outerLineSpeed?: number
  animationType?: string
}