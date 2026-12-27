import '@/styles/layout/navigation/_side-navigation.scss'
import { UrlNode } from '@/types/misc'
import Link from 'next/link'
import LinkButton from '../../ui/button/linkButton'
import { Avatar, Button, CloseButton, Drawer, Portal } from '@chakra-ui/react'
import { UserCog } from 'lucide-react'
import QuickAccess from './quickAccess'

export default function SideNavigation({urlSet}:{urlSet: UrlNode[]}) {

    return (
        <div id="side-navigation">
           <div id='logo'>
                <Link href={'/'}>
                    <img src={'/brand/logo_white.svg'} />
                </Link>
           </div>
           <div id='side-navigation__content'>
                <nav id='side-navigation__links'>
                    <div id='main-links' className='side-navigation__link-container'>
                        {
                            urlSet.map((node: UrlNode, idx: number) => (
                                <LinkButton 
                                    key={idx}
                                    label={node.label}
                                    href={node.href}
                                    icon={node.icon}
                                />
                            ))
                        }
                    </div>
                    <QuickAccess />
                </nav>
                <footer id='profile-access'>
                    <Avatar.Root>
                        <Avatar.Fallback />
                        <Avatar.Image src={'/profile-pictures/default.jpg'} />
                    </Avatar.Root>
                    <p id='profile-access__username'>Username</p>
                    <Button>
                        <UserCog />
                        Profile
                    </Button>
                </footer>
           </div>
        </div>
    )
}
