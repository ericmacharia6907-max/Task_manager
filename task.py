from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Task format: {'id', 'text', 'completed', 'category'}
tasks = []
categories = ['Work', 'Personal', 'Shopping', 'Other']

@app.route('/')
def index():
    selected_category = request.args.get('category', 'All')
    if selected_category == 'All':
        filtered_tasks = tasks
    else:
        filtered_tasks = [t for t in tasks if t['category'] == selected_category]
    return render_template(
        'index.html',
        tasks=filtered_tasks,
        categories=['All'] + categories,
        selected_category=selected_category
    )

@app.route('/add', methods=['POST'])
def add_task():
    task_text = request.form.get('task')
    category = request.form.get('category')
    if task_text and category:
        task = {
            'id': len(tasks) + 1,
            'text': task_text,
            'completed': False,
            'category': category
        }
        tasks.append(task)
    return redirect(url_for('index', category=category))

@app.route('/toggle/<int:task_id>')
def toggle_task(task_id):
    for task in tasks:
        if task['id'] == task_id:
            task['completed'] = not task['completed']
            break
    return redirect(request.referrer or url_for('index'))

@app.route('/delete/<int:task_id>')
def delete_task(task_id):
    global tasks
    tasks = [t for t in tasks if t['id'] != task_id]
    return redirect(request.referrer or url_for('index'))

@app.route('/edit/<int:task_id>', methods=['GET', 'POST'])
def edit_task(task_id):
    task = next((t for t in tasks if t['id'] == task_id), None)
    if not task:
        return redirect(url_for('index'))
    if request.method == 'POST':
        task['text'] = request.form.get('task')
        task['category'] = request.form.get('category')
        return redirect(url_for('index'))
    return render_template(
        'edit.html',
        task=task,
        categories=categories
    )

if __name__ == '__main__':
    app.run(debug=True)
