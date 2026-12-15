import React, { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { Text, View } from 'react-native';
import styles from '../style';

export default function ConnectionStatus() {
  const [status, setStatus] = useState('Checking...');

  useEffect(() => {
    function updateStatus(state) {
      setStatus(state.isConnected ? 'Connected' : 'Disconnected');
    }

    NetInfo.fetch().then(updateStatus);
    const unsubscribe = NetInfo.addEventListener(updateStatus);

    return unsubscribe;
  }, []);

  return (
    <View
      style={[
        styles.connectionStatus,
        status === 'Connected'
          ? styles.connectionStatusConnected
          : status === 'Disconnected'
            ? styles.connectionStatusDisconnected
            : styles.connectionStatusChecking,
      ]}
    >
      <Text style={styles.connectionStatusText}>{status}</Text>
    </View>
  );
}
