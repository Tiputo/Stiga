import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSideFetch } from '../../lib/graphql/gqlfetch'
import createMessage from '../../lib/graphql/mutations/createMessage'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') return res.status(405).end()
    const { firstName, lastName, email, phone, message, consent } = req.body
    const result = await serverSideFetch(createMessage, {
        data: { firstName, lastName, email, phone, message, consent },
    })
    res.status(200).json(result)
}