import {studioMaps,ivory,bronze,red,wood,gold,candy,teal,brass,lamp} from './world.js'
import {berthPaints} from './berth.js'
import * as finishes from './interior-finishes.js'

// Both sides of the transfer use the very same paints. In particular, the
// existing lamp controls must still change all the strips as a single set.
export const swatches={...studioMaps,...finishes.cabinMaps}
const base={...berthPaints,ivory,bronze,red,wood,gold,candy,teal,brass,lamp}
export const paints={
 ...Object.fromEntries(Object.entries(finishes).filter(([,m])=>m?.isMaterial)),
 ...Object.fromEntries(Object.entries(base).map(([k,v])=>['world.'+k,v]))
}
