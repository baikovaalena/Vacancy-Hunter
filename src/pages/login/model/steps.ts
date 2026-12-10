export interface ILoginStep {
  title: string
  description: string
  /** На мобилке шаг показывается одной строкой с другим текстом */
  mobileText: string
}

export const LOGIN_STEPS: ILoginStep[] = [
  {
    title: 'Вход через Telegram',
    description: 'Без паролей и регистрации',
    mobileText: 'Входите через Telegram',
  },
  {
    title: 'Резюме из PDF',
    description: 'Заполним форму за вас, останется проверить',
    mobileText: 'Загружаете резюме и выбираете каналы',
  },
  {
    title: 'Готовые отклики',
    description: 'Вакансия и письмо к ней на одной странице',
    mobileText: 'Получаете подходящие вакансии с готовым письмом',
  },
]
