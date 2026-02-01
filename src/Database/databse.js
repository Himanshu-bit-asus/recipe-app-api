import {drizzle} from 'drizzle-orm/neon-http'
import {neon} from "@neondatabase/serverless"
import { env } from '../config/env.js'
import * as schema from '../Database/schema.js'
const sql=neon(env.DATABASE_URI)
export const db=drizzle(sql,{schema})