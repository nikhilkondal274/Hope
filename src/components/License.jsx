import { View, Text, Image } from 'react-native'
import React from 'react'
import NewPdf from '../assets/NewPdf.svg';
import DownOne from '../assets/DownOne.svg';

const License = () => {
  return (
    <View style={Styles.container}>

        <View style={Styles.LicenseArea}>
            <Text style={{fontSize:18}}>License’s</Text>

            <View style={Styles.pdfOne}>
                <Text style={{color:"#808080"}}>License-1</Text>
                <View style={{flexDirection:"row", alignItems:"center", marginTop:5}}>
                    <NewPdf height={20} width={20}/>
                    <Text style={{marginLeft:15}}>Food_License_Document.pdf</Text>
                    <DownOne height={11} width={11} style={{marginLeft:"auto"}} />
                </View>
            </View>

            <View style={Styles.pdfOne}>
                <Text style={{color:"#808080"}}>License-2</Text>
                <View style={{flexDirection:"row", alignItems:"center", marginTop:5}}>
                    <NewPdf height={20} width={20}/>
                    <Text style={{marginLeft:15}}>NGO Agreement.pdf</Text>
                    <DownOne height={11} width={11} style={{marginLeft:"auto"}} />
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