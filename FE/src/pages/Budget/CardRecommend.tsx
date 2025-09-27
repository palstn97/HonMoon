// src/pages/Budget/CardRecommend.tsx
import CardTest from '../../components/budget/CardTest'
import RecentExpense from '../../components/budget/RecentExpense'
import CardLink from '../../components/budget/CardLink'
import CardLinkForm from '../../components/budget/CardLinkForm'


export default function CardRecommend() {
    return (
    <div>
        <CardLinkForm />
        <CardLink />
        <RecentExpense />
        <CardTest />

    </div>
    )
}