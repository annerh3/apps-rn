import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '÷'
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0');
    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation = useRef<Operator>();

    useEffect(() => {
        if (lastOperation.current) {
            const firsFormulaPart = formula.split(' ').at(0);
            setFormula(`${firsFormulaPart} ${lastOperation.current} ${number}`)
        } else {
            setFormula(number);
        }
    }, [number])

    useEffect(() => {
        //TODO: Clacular subresultado
        setFormula(number);

    }, [formula])

    const clean = () => {
        setNumber('0');
        setPrevNumber('0')
        setFormula('0');

        lastOperation.current = undefined
    }

    const toggleSign = () => {
        if (number.includes('-')) {
            return setNumber(number.replace('-', ''))
        }
        setNumber('-' + number)
    }

    const deleteLast = () => {
        let currentSign = '';
        let temporalNumber = number;

        //Maneja signo negativo
        if (number.includes('-')) {
            currentSign = '-';
            temporalNumber = number.substring(1)
        }

        //Eliminar el ultimo caracter
        if (temporalNumber.length > 1) {
            return setNumber(currentSign + temporalNumber.slice(0, -1));
        }
        //si solo queda un digito
        setNumber('0')
    }

    const divideOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.divide;
    }

    const MultipyOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.multiply;
    }
    const subtractOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.subtract;
    }
    const addOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.add;
    }

    const setLastNumber = () => {
        //TODO: Calcilar resultado

        if (number.endsWith('.')) {
            setPrevNumber(number.slice(0, -1));
        }
        setPrevNumber(number);
        setNumber('0')
    }

    const calculateSubResult = () => {
       
    }

    const buildNumber = (numberString: string) => {
        //Verificar si ya existe un . decimal
        if (number.includes('.') && numberString === '.') {
            return;
        }

        if (number.startsWith('0') || number.startsWith('-0')) {
            if (numberString === '.') {
                return setNumber(number + numberString)
            }

            //Evaluar si es otro cero y no hay un punto
            if (numberString === '0' && number.includes('.')) {
                return setNumber(number + numberString);
            }

            //Evaluar si es diferente de cero ,no hay punto decimaal
            if (numberString !== '0' && !number.includes('.')) {
                return setNumber(numberString);
            }

            //evitar el 0000
            if (numberString === '0' && !number.includes('.')) {
                return;
            }
        }

        setNumber(number + numberString)
    }
    return {
        //Props
        formula,
        number,
        prevNumber,
        //Methods of Functions
        buildNumber,
        clean,
        toggleSign,
        deleteLast,
        divideOperation,
        MultipyOperation,
        subtractOperation,
        addOperation,
    }
}