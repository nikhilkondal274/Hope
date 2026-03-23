import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StepForm({ currentStep = 1 }) {
    
  const steps = ['Information', 'Gallery', 'Finance'];

  return (
    <View style={styles.container}>
      
      {/* Background Line */}
      <View style={styles.line} />
      <View
     style={[
    styles.activeLine,
    {
      width: `${((currentStep - 1) / (steps.length)) * 100}%`,
    },
    ]}  
    />  

      {/* Steps */}
      <View style={styles.row}>
        {steps.map((label, index) => {
          const step = index + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;

          return (
            <View key={index} style={styles.stepContainer}>
              
              {/* Circle */}
              <View
                style={[
                  styles.circle,
                  (isActive || isCompleted) && styles.activeCircle,
                ]}
              >
                <Text
                  style={[
                    styles.stepText,
                    (isActive || isCompleted) && styles.activeText,
                  ]}
                >
                  {step.toString().padStart(2, '0')}
                </Text>
              </View>

              {/* Label */}
              <Text style={styles.label}>{label}</Text>
            </View>
          );
        })}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  stepContainer: {
    alignItems: 'center',
    flex: 1,
  },

  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#cbd5e1',
    backgroundColor: '#eef0f1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeCircle: {
    backgroundColor: '#1E3A8A',
    borderColor: '#1E3A8A',
  },

  stepText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#94a3b8',
  },

  activeText: {
    color: '#fff',
  },

  label: {
    marginTop: 6,
    fontSize: 12,
    color: '#64748b',
  },

  line: {
    position: 'absolute',
    top: 45,
    left: 45,
    right: 45,
    height: 2,
    backgroundColor: '#cbd5e1',
  },

  activeLine: {
  position: 'absolute',
  top: 45,
  left: 45,
  height: 2,
  backgroundColor: '#1E3A8A',
},

});