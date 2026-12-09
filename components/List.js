import React, { useRef, useState } from 'react';
import Animated, { runOnJS, SlideInRight, SlideOutRight } from 'react-native-reanimated';
import PropTypes from 'prop-types';
import { ActivityIndicator, FlatList, Image, Modal, Pressable, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import styles from '../style';
import ListControls from "./ListControl";

export default function List({
    Controls = ListControls,
    data,
    onFilter,
    onSort,
    asc,
    loading,
    error,
    imageUri,
    imageDescription,
}) {
    const [selectedName, setSelectedName] = useState(null);
    const [isModalContentVisible, setIsModalContentVisible] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const swipeableRefs = useRef(new Map());
    const openSwipeable = useRef(null);

    const finishModalClose = () => {
        setSelectedName(null);
    };

    const closeModal = () => {
        if (openSwipeable.current) {
            openSwipeable.current.close();
            openSwipeable.current = null;
        }
        setIsModalContentVisible(false);
    };

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={data}
                ListHeaderComponent={
                    <>
                        <View style={styles.screenImageContainer}>
                            {!imageError && (
                                <Image
                                    source={{ uri: imageUri }}
                                    style={styles.screenImage}
                                    resizeMode="cover"
                                    accessibilityLabel={imageDescription}
                                    onLoad={() => setImageLoading(false)}
                                    onError={() => {
                                        setImageError(true);
                                        setImageLoading(false);
                                    }}
                                />
                            )}
                            {imageLoading && !imageError && (
                                <ActivityIndicator style={styles.imageLoading} />
                            )}
                            {imageError && <Text style={styles.imageError}>Unable to load image</Text>}
                        </View>
                        <Text style={styles.swipeInstruction}>
                            Swipe an item to see information
                        </Text>
                        <Controls {...{ onFilter, onSort, asc }} />
                    </>
                }
                ListEmptyComponent={
                    loading ? <ActivityIndicator /> : error ? <Text>{error}</Text> : null
                }
                renderItem={({ item }) => (
                    <Swipeable
                        ref={(ref) => {
                            if (ref) {
                                swipeableRefs.current.set(item.key, ref);
                            } else {
                                swipeableRefs.current.delete(item.key);
                            }
                        }}
                        renderRightActions={() => <View style={styles.swipeAction} />}
                        onSwipeableOpen={() => {
                            openSwipeable.current = swipeableRefs.current.get(item.key);
                            setSelectedName(item.value);
                            setIsModalContentVisible(true);
                        }}
                    >
                        <Text style={styles.listItem}>{item.value}</Text>
                    </Swipeable>
                )}
            />
            <Modal
                visible={selectedName !== null}
                transparent
                animationType="none"
                onRequestClose={closeModal}
            >
                <Animated.View style={styles.modalOverlay}>
                    {isModalContentVisible && (
                        <Animated.View
                            style={styles.modalContent}
                            entering={SlideInRight}
                            exiting={SlideOutRight.withCallback((finished) => {
                                if (finished) {
                                    runOnJS(finishModalClose)();
                                }
                            })}
                        >
                            <Text style={styles.modalTitle}>{selectedName}</Text>
                            <Pressable
                                accessibilityRole="button"
                                onPress={closeModal}
                                style={styles.modalClose}
                            >
                                <Text style={styles.modalCloseText}>Close</Text>
                            </Pressable>
                        </Animated.View>
                    )}
                </Animated.View>
            </Modal>
        </View>
    );
}
List.propTypes = {
  Controls: PropTypes.elementType,
  data: PropTypes.array.isRequired,
  onFilter: PropTypes.func.isRequired,
  onSort: PropTypes.func.isRequired,
  asc: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string.isRequired,
};

