import React from 'react';
import { View } from 'react-native';
import styles from '../style';
import ListContainer from '../components/ListContainer';
import { getStarships } from '../components/Api';

export default function Spaceships() {
    return (
        <View style={styles.container}>
            <ListContainer
                loadItems={getStarships}
                imageUri="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR8r_9gKT6kMnmWSjqbf3NDMi8cOJxtPRHhIyZUSXT-O5-gpiNv"
                imageDescription="Rocket launching into space"
            />
        </View>
    );
}
