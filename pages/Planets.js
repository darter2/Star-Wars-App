import React from 'react';
import { View } from 'react-native';
import styles from '../style';
import ListContainer from '../components/ListContainer';
import { getPlanets } from '../components/Api';

export default function Planets() {
    return (
        <View style={styles.container}>
            <ListContainer
                loadItems={getPlanets}
                imageUri="https://static.wikia.nocookie.net/starwars/images/3/34/Mandalore-2025ToppsSWHyperspace.png/revision/latest/top-crop/width/200/height/150?cb=20260219064951"
                imageDescription="Planet in space"
            />
        </View>
    );
}
