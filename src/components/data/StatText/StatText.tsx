
import { useTranslations } from 'next-intl';
import './statText.scss';

interface Props {
    label: string,
    value: string | number
}

export default function StatText(props: Props) {
    const t = useTranslations()
    return (
        <div className='stat-text'>
            {props.label}:&nbsp;<span>{props.value != undefined ? props.value : t('data.n/a')}</span>
        </div>
    )
}