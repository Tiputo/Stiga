import { ApplicationEntrypoint, Pages, runReactApp } from '@contember/admin'
import '@contember/admin/style.css'
import * as React from 'react'
import { Layout } from './components/Layout'
import './index.css'

const apiBaseUrl = import.meta.env.VITE_CONTEMBER_ADMIN_API_BASE_URL
const project = import.meta.env.VITE_CONTEMBER_ADMIN_PROJECT_NAME
const loginToken = '0000000000000000000000000000000000000000'

runReactApp(
	<ApplicationEntrypoint
		basePath="/"
		apiBaseUrl={apiBaseUrl}
		loginToken={loginToken}
		project={project}
		stage="live"
		envVariables={{ WEB_URL: import.meta.env.VITE_CONTEMBER_ADMIN_WEB_URL }}
		children={<Pages layout={Layout} children={import.meta.glob('./pages/**/*.tsx')} />}
	/>,
)