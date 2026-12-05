import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useClicker } from '@/components/clicker-context';

export default function HomeScreen() {
  const { score, record } = useClicker();
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const scale = useSharedValue(1);
  const startScale = useSharedValue(1);
  const single = Gesture.Tap().numberOfTaps(1).maxDuration(220).maxDistance(12).runOnJS(true).onEnd((_e, success) => { if (success) record('single', 1); });
  const double = Gesture.Tap().numberOfTaps(2).maxDuration(260).maxDistance(18).runOnJS(true).onEnd((_e, success) => { if (success) record('double', 2); });
  const hold = Gesture.LongPress().minDuration(3000).maxDistance(18).runOnJS(true).onEnd((_event, success) => { if (success) record('hold', 10); });
  const pan = Gesture.Pan().minDistance(8).onUpdate((e) => { x.value = e.translationX; y.value = e.translationY; }).runOnJS(true).onEnd((e) => {
    if (Math.abs(e.translationX) > 90 && Math.abs(e.velocityX) > 500) {
      record(e.translationX < 0 ? 'left' : 'right', Math.floor(Math.random() * 10) + 1);
    } else if (Math.abs(e.translationX) > 12 || Math.abs(e.translationY) > 12) record('drag');
    x.value = withSpring(0); y.value = withSpring(0);
  });
  const pinch = Gesture.Pinch().runOnJS(true).onBegin(() => { startScale.value = scale.value; }).onUpdate((e) => { scale.value = Math.min(1.65, Math.max(0.65, startScale.value * e.scale)); }).onEnd((_event, success) => { if (success) record('resize', 3); });
  const taps = Gesture.Exclusive(double, single);
  const tapOrHold = Gesture.Exclusive(hold, taps);
  const gestures = Gesture.Simultaneous(pan, pinch, tapOrHold);
  const ballStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }] }));

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.eyebrow}>CLICKER • ЛАБОРАТОРНА</Text>
      <Text style={styles.title}>Твій рахунок</Text>
      <View style={styles.scoreCard}><Text style={styles.score}>{score}</Text><Text style={styles.caption}>очок</Text></View>
      <View style={styles.playArea}>
        <GestureDetector gesture={gestures}>
          <Animated.View style={[styles.ball, ballStyle]}><Text style={styles.ballText}>ТИСНИ</Text></Animated.View>
        </GestureDetector>
      </View>
      <Text style={styles.hint}>Тапай, утримуй, перетягуй або змінюй розмір двома пальцями</Text>
      <View style={styles.legend}><Text style={styles.legendText}>👆 +1   •   👆👆 +2   •   ✨ утримання +10</Text><Text style={styles.legendText}>↔ швидкий свайп: випадковий бонус   •   🤏 +3</Text></View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
 safe:{flex:1,backgroundColor:'#F7F4FC',paddingHorizontal:24,paddingTop:18,alignItems:'center'},
 eyebrow:{fontSize:12,fontWeight:'800',letterSpacing:1.4,color:'#766A8D'},title:{fontSize:30,fontWeight:'800',color:'#211B2B',marginTop:12},
 scoreCard:{marginTop:20,backgroundColor:'#fff',borderRadius:24,paddingVertical:17,paddingHorizontal:42,alignItems:'center',minWidth:160,elevation:2},
 score:{fontSize:48,fontWeight:'900',color:'#6750A4',lineHeight:54},caption:{fontSize:14,color:'#746D7E'},
 playArea:{flex:1,width:'100%',alignItems:'center',justifyContent:'center',minHeight:250},
 ball:{width:176,height:176,borderRadius:88,backgroundColor:'#8B72D6',alignItems:'center',justifyContent:'center',borderWidth:8,borderColor:'#DCD3F5',elevation:10},
 ballText:{color:'#fff',fontWeight:'900',letterSpacing:2,fontSize:18},
 hint:{textAlign:'center',fontSize:15,lineHeight:22,color:'#595263',maxWidth:330},
 legend:{marginTop:22,marginBottom:20,backgroundColor:'#EEE9F7',padding:16,borderRadius:18,gap:8},
 legendText:{fontSize:12,textAlign:'center',color:'#554C62'}
});
