import { RouteObject } from 'react-router-dom'

import { PublicRoutes } from './public'

export const routes = (): RouteObject[] => {
    return [
        ...PublicRoutes
    ]
}