FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY web_app.py schedule_model.py ./
COPY web/*.js web/*.css web/index.html web/actual_output_template.xlsx ./web/
RUN python -c "import web_app as w; assert w.load_workbook and w.model.pulp.PULP_CBC_CMD(msg=False).available()"

ENV PORT=8765
EXPOSE 8765
CMD ["python", "web_app.py"]
