import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useClicker } from '@/components/clicker-context';

export default function TasksScreen() {
 const { score, progress, lastAction } = useClicker();
 const tasks = [
  ['10 одиночних натискань', progress.singles >= 10, Math.min(progress.singles,10), 10],
  ['5 подвійних натискань', progress.doubles >= 5, Math.min(progress.doubles,5), 5],
  ['Утримати кульку 3 секунди', progress.hold, progress.hold ? 1 : 0, 1],
  ['Перетягнути кульку', progress.drag, progress.drag ? 1 : 0, 1],
  ['Свайпнути ліворуч', progress.left, progress.left ? 1 : 0, 1],
  ['Свайпнути праворуч', progress.right, progress.right ? 1 : 0, 1],
  ['Змінити розмір кульки', progress.resize, progress.resize ? 1 : 0, 1],
  ['Набрати 100 очок', score >= 100, Math.min(score,100), 100],
  ['Подвійний тап, потім свайп праворуч', lastAction === 'right', lastAction === 'right' ? 1 : 0, 1],
 ] as const;
 const completed = tasks.filter((task) => task[1]).length;
 return <SafeAreaView style={styles.safe}><Text style={styles.title}>Завдання</Text><Text style={styles.subtitle}>Виконано {completed} із {tasks.length}</Text>
  <ScrollView contentContainerStyle={styles.list}>{tasks.map(([label, done, value, total]) => <View key={label} style={styles.card}><View style={styles.row}><Text style={styles.label}>{label}</Text><Text style={[styles.badge,done?styles.done:styles.active]}>{done?'Виконано':'В процесі'}</Text></View><View style={styles.track}><View style={[styles.fill,{width:`${Math.min(value/total,1)*100}%`}]} /></View><Text style={styles.progress}>{value} / {total}</Text></View>)}</ScrollView></SafeAreaView>;
}
const styles=StyleSheet.create({safe:{flex:1,backgroundColor:'#F7F4FC',paddingHorizontal:20,paddingTop:18},title:{fontSize:30,fontWeight:'800',color:'#211B2B'},subtitle:{fontSize:15,color:'#706879',marginTop:5,marginBottom:18},list:{gap:12,paddingBottom:20},card:{backgroundColor:'#fff',borderRadius:18,padding:16,elevation:1},row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8},label:{fontSize:15,fontWeight:'700',color:'#2B2533',flex:1},badge:{fontSize:11,fontWeight:'800',paddingHorizontal:9,paddingVertical:5,borderRadius:20,overflow:'hidden'},done:{backgroundColor:'#DDF3E6',color:'#287344'},active:{backgroundColor:'#EEEAF4',color:'#71677E'},track:{height:6,backgroundColor:'#EEEAF4',borderRadius:4,marginTop:13,overflow:'hidden'},fill:{height:'100%',backgroundColor:'#8067C8',borderRadius:4},progress:{fontSize:11,color:'#766E80',textAlign:'right',marginTop:6}});
