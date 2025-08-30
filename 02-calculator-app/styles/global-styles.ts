import { Colors } from "@/constants/Colors";
import { BackHandler, StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
   background: {
        backgroundColor: Colors.backGround, flex: 1
   },

   CalculatorContainer: {
       flex: 1,
       justifyContent: 'flex-end',
       paddingBottom: 20
   },

   mainResult: {
       color: Colors.textPrimary,
       fontSize: 70,
       textAlign: 'right',
       fontWeight: '400',
   },

   subResult: {
       color: Colors.textSecondary,
       fontSize: 50,
       textAlign: 'right',
       fontWeight: '300',
   },

   row: {
       flexDirection: 'row',
       justifyContent: 'center',
       marginBottom: 20,
       paddingHorizontal: 10
   },

   button: {
       height:80,
       width: 80,
      // backgroundColor: Colors.darkGray,
       borderRadius: 100,
       justifyContent: 'center',
       marginHorizontal: 10
   },

   buttonText: {
       textAlign: 'center',
       padding: 10,
       fontSize: 30,
       color: Colors.textPrimary,
       fontFamily: 'RobotoSlab', 
       fontWeight: 300
   },
})