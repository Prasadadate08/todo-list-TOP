const taskFormDOM = (id, taskToEdit) => {

    const formElement = [
    {name:"Title", labelText:"Title", type:"text"},
    {name:"Desc", labelText:"Description", type:"text"},
    {name:"DueDate", labelText:"Due date", type:"date"},
    {name:"Priority", labelText:"Priority", type:"text"}
]

    const priorityValues = ['P1','P2','P3','P4']

    const container = document.querySelector('.container')
    const form = document.createElement('form')
    const formDiv = document.createElement('div')
    const btnDiv = document.createElement('div')
    const btnClose = document.createElement('button')
    const btnAdd = document.createElement('button')

    container.textContent=''

    container.appendChild(formDiv)
    formDiv.classList.add('form-container')

    formDiv.appendChild(form)
    form.setAttribute('action'," ")
    form.classList.add('task-form')

    for (let {name,labelText, type} of formElement) {
        const formRowDiv = document.createElement('div')
        const label = document.createElement('label')
        const inputValue = document.createElement('input')
        const selection = document.createElement('select')

        if(name === 'Priority'){

            formRowDiv.classList.add('form-row')

            label.setAttribute('for',name.toLowerCase())
            label.textContent=labelText

            selection.setAttribute('name',name.toLowerCase())
            selection.setAttribute('id',name.toLowerCase())

            form.appendChild(formRowDiv)
            formRowDiv.appendChild(label)
            formRowDiv.appendChild(selection)
            
            for(let option of priorityValues){
                const options = document.createElement('option')
                options.setAttribute('value', option)
                options.textContent=option
                selection.appendChild(options)
            }
        }
        else{
            formRowDiv.classList.add('form-row')
            label.setAttribute('for',name.toLowerCase())
            label.textContent =labelText

            inputValue.setAttribute('type',type)
            inputValue.setAttribute('name',name.toLowerCase())
            inputValue.setAttribute('id',name.toLowerCase())

            inputValue.required=true

            form.appendChild(formRowDiv)
            formRowDiv.appendChild(label)
            formRowDiv.appendChild(inputValue)
        }
    }

    form.appendChild(btnDiv)
    btnDiv.classList.add('form-btn')

    btnAdd.classList.add('add-task')
    btnAdd.setAttribute('data-project-id',id)
    btnAdd.textContent="Add Task"

    btnClose.classList.add('form-close')
    btnClose.textContent="Close"
    btnClose.setAttribute('type','button')

    btnDiv.appendChild(btnAdd)
    btnDiv.appendChild(btnClose)


    if(taskToEdit){
        console.log(typeof taskToEdit)
        form.querySelector('#title').value=taskToEdit.title
        form.querySelector('#desc').value=taskToEdit.desc
        form.querySelector('#duedate').value=taskToEdit.dueDate
        form.querySelector('#priority').value=taskToEdit.priority

        btnAdd.textContent='Save'
        btnAdd.classList.add('save')
        btnAdd.setAttribute('data-task-id',taskToEdit.id)
        
    }

}

export{taskFormDOM}