const renderTasksProgressData = (tasks) => {
   let tasksProgress;
   const tasksProgressDom = document.getElementById('tasks-progress')
   if (tasksProgressDom) tasksProgress = tasksProgressDom;
   else {
      const newTasksProgressDom = document.createElement('div');
      newTasksProgressDom.id = 'tasks-progress';
      document.getElementById('todo-footer').appendChild(newTasksProgressDom);
      tasksProgress = newTasksProgressDom;
   }

   const doneTasks = tasks.filter (({checked}) => checked).length
   const totalTasks = tasks.length
   tasksProgress.textContent = `${doneTasks}/${totalTasks} concluidas`

}

const getTasksFromLocalStorage = () => {
   const localTasks = JSON.parse(window.localStorage.getItem ('tasks'))
   return localTasks ? localTasks : [];
}

const setTasksInLocalStorage = (tasks) => {
   window.localStorage.setItem ('tasks', JSON.stringify(tasks));
}


const removeTask = (taskId) => {
   const tasks = getTasksFromLocalStorage();
   const updatedTasks = tasks.filter (({id}) => parseInt(id) !== parseInt(taskId));
   setTasksInLocalStorage(updatedTasks)
   renderTasksProgressData(updatedTasks)

   document
   .getElementById("todo-list")
   .removeChild(document.getElementById (taskId));
}


const removeDoneTasks = () => {
   const tasks = getTasksFromLocalStorage()
   const tasksToRemove = tasks
   .filter (({checked}) => checked)
   .map(({id}) => id)

   const updatedTasks = tasks.filter(({checked}) => !checked);
   setTasksInLocalStorage(updatedTasks)
   renderTasksProgressData(updatedTasks)

   tasksToRemove.forEach((taskToRemove) => {
      document
      .getElementById("todo-list")
      .removeChild(document.getElementById (taskToRemove))
   })
   
}

const createTaskListItem = (task, checkbox) => {
   const list = document.getElementById('todo-list');
   const toDo = document.createElement('li');

   const removeTaskButton = document.createElement ('button');
   removeTaskButton.textContent = 'x';
   removeTaskButton.arialabel = 'Remover tarefa';

   removeTaskButton.onclick = () => removeTask(task.id);

   toDo.id = task.id;
   toDo.appendChild (checkbox);
   toDo.appendChild(removeTaskButton);
   list.appendChild(toDo);

   return toDo;
}

const onCheckBoxClick = (event) => {
   const [id] = event.target.id.split('-');

   const tasks = getTasksFromLocalStorage();
   
   const updatedTasks = tasks.map((task)=> {
      return parseInt (task.id) === parseInt (id)
      ? {...task, checked: event.target.checked }
   : task
   })

   setTasksInLocalStorage(updatedTasks)
   renderTasksProgressData(updatedTasks)
}

const getCheckboxInput = ({id, description, checked}) => {
   const checkbox = document.createElement('input');
   const label = document.createElement('label')
   const wrapper = document.createElement('div');
   const checkboxId = `${id}-checkbox`;

   checkbox.type ='checkbox';
   checkbox.id =checkboxId;
   checkbox.checked = checked || false;
   checkbox.addEventListener('change', onCheckBoxClick)

   label.textContent= description;
   label.hotmlFor=checkboxId;

   wrapper.className= 'checkbox-label-container';

   wrapper.appendChild(checkbox);
   wrapper.appendChild(label);

   return wrapper;
}

const getNewTaskId = () => {
   const tasks = getTasksFromLocalStorage ()
   const lastId = tasks[tasks.length - 1]?.id;
   return lastId ? lastId +1 : 1;
}

const getNewTaskData = (event) => {
   const description = event.target.elements.description.value;
   const id = getNewTaskId ();

   return {description, id}
}

const getCtreatedTaskInfo  = (event) => new Promise ((resolve) => {
   setTimeout (() => {
      resolve(getNewTaskData(event))
   }, 3000)
})

const createTask = async (event) => {
   event.preventDefault ();
   document.getElementById('save-task').setAttribute('disable', true)
   const newTaskData = await getCtreatedTaskInfo (event);

   const checkbox = getCheckboxInput(newTaskData)
   createTaskListItem (newTaskData, checkbox)

   const tasks = getTasksFromLocalStorage ();
   const updatedTasks = [...tasks,
      {id: newTaskData.id, description: newTaskData.description,checked: false}
   ]

   setTasksInLocalStorage(updatedTasks)
   renderTasksProgressData(updatedTasks)

   document.getElementById('description').value =''
   document.getElementById('save-task').removeattribute('disabled')
}
   
 
window.onload = function() {
   const form = document.getElementById('create-todo-form');
   form.addEventListener('submit', createTask)

   const tasks = getTasksFromLocalStorage ();
   
   tasks.forEach ((task) => {
      const checkbox = getCheckboxInput(task);
      createTaskListItem (task, checkbox)
      
   })

   renderTasksProgressData(tasks)
}

