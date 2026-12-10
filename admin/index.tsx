import { ApplicationEntrypoint, Pages, runReactApp } from '@contember/admin'
import '@contember/admin/style.css'
import * as React from 'react'
import { Layout } from './components/Layout'
import './index.css'

runReactApp(
	<ApplicationEntrypoint
		basePath="/"
		apiBaseUrl={import.meta.env.VITE_CONTEMBER_ADMIN_API_BASE_URL}
		sessionToken={import.meta.env.VITE_CONTEMBER_ADMIN_SESSION_TOKEN}
		project={import.meta.env.VITE_CONTEMBER_ADMIN_PROJECT_NAME}
		stage="live"
		envVariables={{ WEB_URL: import.meta.env.VITE_CONTEMBER_ADMIN_WEB_URL }}
		children={<Pages layout={Layout} children={import.meta.glob('./pages/**/*.tsx')} />}
	/>,
)
