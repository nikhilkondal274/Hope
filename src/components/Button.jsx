import {  Text, TouchableOpacity } from 'react-native'
import React from 'react'

const Button = () => {
  return (
    
      <TouchableOpacity style={Styles.continueBtn}>
        <Text style={{color:'#ffffff', fontSize:12, fontWeight:'bold', letterSpacing: 1, marginHorizontal:'120'}}>CONTINUE</Text>
      </TouchableOpacity>
    
  )
}

export default Button

const Styles = {

    continueBtn:{
    height:50,
    width:320,
    backgroundColor:'#000000',
    marginTop:25,
    borderRadius:5,
    justifyContent:'center',
    alignItem:'center',
    
    
  },

}