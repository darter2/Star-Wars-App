import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    connectionStatus: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 32,
      paddingHorizontal: 12,
      marginTop: 40
    },
    connectionStatusConnected: {
      backgroundColor: '#166534',
    },
    connectionStatusDisconnected: {
      backgroundColor: '#991b1b',
    },
    connectionStatusChecking: {
      backgroundColor: '#374151',
    },
    connectionStatusText: {
      color: 'white',
      fontSize: 14,
      fontWeight: '600',
    },
    container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    },
    listContainer: {
      flex: 1,
      flexDirection: "column",
      paddingTop: 40,
      
    },
    screenImageContainer: {
      height: 180,
      justifyContent: "center",
      backgroundColor: "#111827",
    },
    screenImage: {
      width: "100%",
      height: "100%",
    },
    imageLoading: {
      position: "absolute",
      alignSelf: "center",
    },
    imageError: {
      color: "white",
      textAlign: "center",
    },
    listItem: {
      margin: 5,
      padding: 5,
      backgroundColor: "bonewhite",
      textAlign: "center",
    },
    swipeInstruction: {
      paddingHorizontal: 10,
      paddingTop: 8,
      textAlign: "center",
      color: "#555",
    },
    swipeAction: {
      marginVertical: 5,
      width: 120,
      backgroundColor: "transparent",
    },
    modalOverlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
      width: "100%",
      maxWidth: 400,
      alignItems: "center",
      padding: 24,
      borderRadius: 12,
      backgroundColor: "white",
    },
    modalTitle: {
      marginBottom: 20,
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
    },
    modalClose: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 6,
      backgroundColor: "#1d4ed8",
    },
    modalCloseText: {
      color: "white",
      fontWeight: "bold",
    },
    listFilter: {
      height: 40,
      width: 200,
    },
    controls: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: "white",
    },

  
});

export default styles;
