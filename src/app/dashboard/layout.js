import DashboardTabs from '@/ui/DashboardTabs'
import InnerBanner from '@/ui/InnerBanner'
import React from 'react'

export default function RootLayout({children}) {

    return (
        <React.Fragment>
            <InnerBanner title="Dashboard" />
            <section className="flat-spacing-11">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3">
                            <DashboardTabs/>
                        </div>
                        <div className="col-lg-9">
                            {children}
                        </div>
                    </div>
                </div>
            </section>
        </React.Fragment>
    )
}
