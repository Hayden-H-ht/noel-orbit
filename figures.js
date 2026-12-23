import {firstWind,styles,windFigure,prepareWind,hasWind} from './wind.js'
import {prepareCrew,crewFigure,hasCrew} from './crew-models.js'

import {blueCap,blueFlower} from './outfit.js'
// Keep original draw IDs and collection progress stable.
export const shortLabels=["美乐蒂","太妃糖","海盐椰子","小鹿","熊猫","半鱼人","巧克猫","皮亚诺","帕恰狗","布丁狗","小龙","鲸鱼","猫头鹰的智慧","山姆企鹅","栗色玩偶"]
export const crew=[
 ["MY MELODY","bunny",0xFFA6C2,0xFFD0D7,0xC7EEFF],
 ["Toffee","fox",0xC29F82,0x5F4236,0xF6C3A2],
 ["Sea Salt Coconut","bear",0x9FAFC2,0x536D88,0xF6C5AC],
 ["THE DEER","deer",0xB75C42,0xF99D9B,0xEAB275],
 ["THE PANDA","panda",0xF9F0F2,0xAB96C9,0xF5BCC0],
 ["HANGYODON","axolotl",0x85CBC9,0x12A4DC,0xF6A9B7],
 ["CHOCOCAT","cat",0x2E2322,0x67A7D6,0x67A7D6],
 ["MY SWEET PIANO","sheep",0xFBE5EE,0xE3AFC7,0xC08B58],
 ["POCHACCO","puppy",0xFFFEF8,0xE41624,0xE41624],
 ["POMPOMPURIN","capy",0xFFF5AB,0x853431,0x562E32],
 ["Dragon Baby","dragon",0x9AE3D0,0xFFB7A6,0xE87D35],
 ["The Whale","whale",0x6289CD,0x91C9EA,0xFFF4E4],
 ["Wisdom of the Owl","owl",0x905E4A,0xE3A64D,0xE3A64D],
 ["TUXEDOSAM","seal",0x689DD2,0xE67599,0xFFDF68],
 ["Sneaky Chestnut","hedgehog",0x51372B,0xD88918,0xD88918],
 ["胖宝 · JJ","music",0xab75fb,0x5d239e,0xffb5ed],
 ...styles
]
export const prepareFigures=()=>Promise.all([prepareWind(),prepareCrew()])
export const figureReady=id=>id>=firstWind?hasWind(id):hasCrew(id)
export const prepareFigure=id=>id>=firstWind?prepareWind(id):prepareCrew(id)
export const prepareChange=id=>prepareCrew(id,id===0?(blueFlower()?0:17):(blueCap()?15:16))
export const figure=id=>id>=firstWind?windFigure(id):crewFigure(id)

