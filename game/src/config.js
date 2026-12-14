export const terrain={
 '.':['Meadow','Open ground','#bbc981'],
 f:['Pines','+1 DEF · 15% evasion · blocks arrows','#80a567'],
 h:['Ridge','+1 ATK · +1 bow range','#e6b966'],
 w:['River','Impassable','#5999aa'],
 b:['Bridge','Open crossing','#5999aa'],
 c:['Fort','+2 DEF · 15% evasion','#c2ae87']
}
// Health, movement, power, armor, minimum and maximum reach, accuracy
export const stats={
 shield:[17,3,5,2,1,1,92], spear:[15,4,5,2,1,2,90],
 bow:[10,3,5,0,2,3,87], flag:[13,4,3,2,1,1,95],
 raid:[8,3,4,0,1,1,85], brute:[13,2,5,1,1,1,82],
 hunter:[7,3,3,0,2,3,80], chief:[18,3,6,2,1,1,90]
}
export const accuracy=(base,cover,bonus)=>Math.min(100,base+bonus-(cover?15:0))
export const colors={move:'#22d7e3',attack:'#ffae32',threat:'#e93662'}
