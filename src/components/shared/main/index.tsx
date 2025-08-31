import React from 'react'
import AppHeader from '../header'
import AppSidebarLeft from '../sidebar/left'
import AppFooter from '../footer'
import { LayoutProps } from '../../../types/index';

function AppMain({ children }: LayoutProps) {
    return (
        <>
            <AppHeader />
            <main id='app_main'>
                <AppSidebarLeft />
                <main id="app_main_content">
                    {children}
                </main>
            </main>
            <AppFooter />
        </>
    )
}

export default AppMain
