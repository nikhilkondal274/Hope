import { View, Text, Image } from 'react-native'
import React from 'react'

const License = () => {
  return (
    <View style={Styles.container}>

        <View style={Styles.LicenseArea}>
            <Text style={{fontSize:18}}>License’s</Text>

            <View style={Styles.pdfOne}>
                <Text style={{color:"#808080"}}>License-1</Text>
                <View style={{flexDirection:"row", alignItems:"center", marginTop:5}}>
                    <Image source={require('../assets/pdf.png')}/>
                    <Text style={{marginLeft:15}}>Food_License_Document.pdf</Text>
                    <Image source={require('../assets/downlod.png')} style={{marginLeft:"auto"}}/>
                </View>
            </View>

            <View style={Styles.pdfOne}>
                <Text style={{color:"#808080"}}>License-2</Text>
                <View style={{flexDirection:"row", alignItems:"center", marginTop:5}}>
                    <Image source={require('../assets/pdf.png')}/>
                    <Text style={{marginLeft:15}}>NGO Agreement.pdf</Text>
                    <Image source={require('../assets/downlod.png')} style={{marginLeft:"auto"}}/>
                </View>
            </View>

        </View>

      
    </View>
  )
}

export default License

const Styles = {


pdfOne:{
    marginTop:15,
},

LicenseArea:{
    marginTop:12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    padding:20
}

}