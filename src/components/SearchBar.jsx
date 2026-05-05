import {View, TextInput} from 'react-native';
import React, {useState} from 'react';
import Smallsrch from '../assets/Smallsrch.svg';
import firestore from '@react-native-firebase/firestore';



const SearchBar = ({onResults}) => {
  const [text, setText] = useState('');

  const searchUser = async value => {
    setText(value);

    if (!value.trim()) {
      onResults && onResults([]);
      return;
    }

    let results = [];
    const cleanText = value.trim();

    const uidDoc = await firestore()
      .collection('users')
      .doc(cleanText)
      .get();

    if (uidDoc.exists) {
      results.push({id: uidDoc.id, ...uidDoc.data()});
    }

    const snapshot = await firestore()
      .collection('users')
      .where('name', '>=', cleanText)
      .where('name', '<=', cleanText + '\uf8ff')
      .get();

    snapshot.forEach(doc => {
      if (!results.some(u => u.id === doc.id)) {
        results.push({id: doc.id, ...doc.data()});
      }
    });

    const filteredResults = results.filter(item => item && item.id && item.name);

    onResults && onResults(filteredResults);
  };

  return (
    <View style={Styles.searchBar}>
      <TextInput
        placeholder="Search campaign, donor, name or uid"
        value={text}
        onChangeText={searchUser}
        style={Styles.input}
      />

      <Smallsrch width={14} height={14} />
    </View>
  );
};

export default SearchBar;

const Styles = {
  searchBar: {
    flexDirection: 'row',
    height: 45,
    borderColor: '#C3C3C3',
    borderWidth: 0.5,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginTop: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  input: {
    flex: 1,
  },
};