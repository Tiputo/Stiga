import type { NextApiRequest, NextApiResponse } from 'next'
import { serverSideFetch } from '../../lib/graphql/gqlfetch'
import createMatch from '../../lib/graphql/mutations/createMatch'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { playerHomeId, playerAwayId } = req.body
  const home = Number(req.body.playerHomeScore)
  const away = Number(req.body.playerAwayScore)

  const valid =
    UUID.test(String(playerHomeId)) && UUID.test(String(playerAwayId)) &&
    playerHomeId !== playerAwayId &&
    Number.isInteger(home) && Number.isInteger(away) &&
    home >= 0 && home <= 5 && away >= 0 && away <= 5 &&
    home !== away && (home === 5 || away === 5)
  if (!valid) return res.status(400).json({ errors: [{ message: 'Neplatný zápas.' }] })

  const result = await serverSideFetch(createMatch(playerHomeId, home, playerAwayId, away))
  res.status(200).json(result)
}