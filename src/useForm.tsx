

import React, { useState } from 'react';

const useForm = (iniVal: string) => {
 
    const [value, setValue] = useState(iniVal)

    const bind = {
        value,
        onChange: (e: React.ChangeEvent<HTMLInputElement>)=> setValue(e.target.value)
    }

    const reset = ()=>{
        setValue(value)
    }

    return [value, bind, reset] as const
};

export default useForm;