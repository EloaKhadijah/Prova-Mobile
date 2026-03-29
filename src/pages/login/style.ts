import { Dimensions, StyleSheet } from 'react-native';
import { themas } from '../../global/themes';

export const style = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: themas.colors.bgscreen,
	},
	boxTop: {
		height: Dimensions.get('window').height / 5,
		width: '100%',
		alignItems: 'center',
		justifyContent: 'center',
	},
	title: {
		fontSize: 24,
		fontWeight: 'bold',
		color: '#222',
	},
	boxMid: {
		width: '100%',
		paddingHorizontal: 32,
		paddingBottom: 22,
	},
	titleInput: {
		marginLeft: 8,
		color: themas.colors.gray,
		marginTop: 14,
		fontWeight: '600',
	},
	boxInput: {
		width: '100%',
		height: 46,
		borderWidth: 1,
		borderRadius: 30,
		marginTop: 8,
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 12,
		backgroundColor: '#fff',
		borderColor: themas.colors.lightgray,
	},
	input: {
		height: '100%',
		width: '90%',
	},
	boxBottom: {
		width: '100%',
		alignItems: 'center',
		justifyContent: 'center',
		paddingTop: 8,
	},
	button: {
		width: 220,
		height: 50,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: themas.colors.primary,
		borderRadius: 40,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 5,
		},
		shadowOpacity: 0.2,
		shadowRadius: 6,
		elevation: 7,
	},
	textButton: {
		fontSize: 16,
		color: '#ffff',
		fontWeight: 'bold',
	},
	textBottom: {
		marginTop: 18,
		fontSize: 16,
		color: themas.colors.gray,
	},
});
