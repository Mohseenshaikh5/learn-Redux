/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState } from 'react';
import {  Button, StyleSheet, Text,  View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {inc,dec,res} from "./src/redux/services/reducers";



function App() {

  // const [count ,setCount] = useState(0);
  

  // const handleInCrement = () =>{
  //   setCount(count + 1)
  // }

  // const handleDeCrement = () =>{
  //   if(count > 0){
  //     setCount(count - 1)
  //   }

  // }

  const count = useSelector((state: any) => state.counter.value);

  const dispatch = useDispatch();

  return(
    

  <View style={styles.container}>
      <Text style={styles.text}>Counter App</Text>
      
      <View style={{flexDirection: "row", marginTop: 20, padding:5}}>
        <View style={{marginHorizontal: 10}}>
          <Button onPress={()=>dispatch(inc())} title="+" />
        </View>
    <Text style={{fontSize: 20, marginHorizontal: 10}}>{count}</Text>

        <View style={{marginHorizontal: 10}}>
          <Button onPress={()=>dispatch(dec())} title="-" />
        </View>
      </View>

<View style={{marginTop: 20}}>
<Button onPress={() => dispatch(res())} title="Reset" color={"red"}  />
  </View>
    </View>
    )
}



const styles = StyleSheet.create({
  container: {
      justifyContent: 'center',
    alignItems: 'center',
    marginTop:  "30%",
  },
  text:{
    color: "blue",
    fontSize: 20,
      fontWeight: "bold",
      marginTop:"50%"
  }
});

export default App;
