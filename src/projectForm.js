export const drawProjectForm = () => {
     
    const formElement = [
        {name:"Title",labelText:"Title", type:"text"},
        {name:"Desc",labelText:"Description", type:"text"}
    ]
    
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
    form.classList.add('project-form')

    for (let {name,labelText,type} of formElement) {
        const formRowDiv = document.createElement('div')
        const label = document.createElement('label')
        const inputValue = document.createElement('input')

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

    form.appendChild(btnDiv)
    btnDiv.classList.add('form-btn')

    btnAdd.classList.add('add-project')
    btnAdd.textContent="Add Project"

    btnClose.classList.add('form-close')
    btnClose.textContent="Close"
    btnClose.setAttribute('type','button')

    btnDiv.appendChild(btnAdd)
    btnDiv.appendChild(btnClose)

}