import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useClicker } from '@/components/clicker-context';

export default function SettingsScreen() {
 const { reset, score } = useClicker();
 const confirmReset = () => Alert.alert('Скинути прогрес?', 'Очки та всі завдання буде скинуто.', [{text:'Скасувати',style:'cancel'},{text:'Скинути',style:'destructive',onPress:reset}]);
 return <SafeAreaView style={styles.safe}><Text style={styles.title}>Налаштування</Text><Text style={styles.subtitle}>Коротко про гру</Text>
  <View style={styles.card}><Text style={styles.heading}>Як грати</Text><Text style={styles.body}>Натискай на кульку, щоб набирати очки. Подвійний тап дає більше, утримання — бонус, а жести допомагають виконувати завдання.</Text><View style={styles.divider}/><Text style={styles.heading}>Поточний рахунок</Text><Text style={styles.points}>{score} очок</Text></View>
  <Pressable onPress={confirmReset} style={({pressed})=>[styles.button,pressed&&{opacity:.75}]}><Text style={styles.buttonText}>Скинути весь прогрес</Text></Pressable>
 </SafeAreaView>;
}
const styles=StyleSheet.create({safe:{flex:1,backgroundColor:'#F7F4FC',paddingHorizontal:22,paddingTop:18},title:{fontSize:30,fontWeight:'800',color:'#211B2B'},subtitle:{fontSize:15,color:'#706879',marginTop:5,marginBottom:20},card:{backgroundColor:'#fff',borderRadius:20,padding:20,elevation:1},heading:{fontSize:16,fontWeight:'800',color:'#30283A'},body:{fontSize:15,lineHeight:23,color:'#655D6E',marginTop:8},divider:{height:1,backgroundColor:'#EEEAF4',marginVertical:18},points:{fontSize:22,color:'#6750A4',fontWeight:'900',marginTop:7},button:{marginTop:24,backgroundColor:'#A93E52',borderRadius:15,padding:16,alignItems:'center'},buttonText:{color:'#fff',fontWeight:'800',fontSize:15}});
