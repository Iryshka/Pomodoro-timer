import AppLayoutStyles from './AppLayout.module.css'
import appBackground from './images/background.jpg'


export default function AppLayout({children} : {children: React.ReactNode}    ) {
    return (
        <div className={AppLayoutStyles.background} style={{backgroundImage: `url(${appBackground})`}}>
            {children}
        </div>
    )
}