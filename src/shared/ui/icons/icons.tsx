import { Icon, type IProps } from './Icon'

export const TelegramIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <path d="M21 4 3 11l6 2 2 6 3-4 5 4z" />
      <path d="m9 13 8-6" />
    </Icon>
  )
}

export const LockIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </Icon>
  )
}

export const BriefcaseIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <path d="M4 7h16v12H4z" />
      <path d="M9 7V5h6v2" />
      <path d="M4 12h16" />
    </Icon>
  )
}

export const ChevronLeftIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <path d="m15 18-6-6 6-6" />
    </Icon>
  )
}

export const ChevronDownIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  )
}

export const UploadIcon = (props: IProps) => {
  return (
    <Icon {...props}>
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M4 16v4h16v-4" />
    </Icon>
  )
}
