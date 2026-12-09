import React from 'react';
import { View } from 'react-native';
import styles from '../style';
import ListContainer from '../components/ListContainer';
import { getFilms } from '../components/Api';

export default function Films({ navigation }) {
    return (
        <View style={styles.container}>
            <ListContainer
                loadItems={getFilms}
                imageUri="https://cdn.posteritati.com/posters/000/000/078/117/star-wars-md-web.jpg"
                imageDescription="Movie theater"
            />
        </View>
    );
}

