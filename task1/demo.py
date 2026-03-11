inputs = [[1],[2],[3],[4],[5]]
outputs = [7,14,21,28,35]
from sklearn.svm import SVC
model1 = SVC()
from sklearn.linear_model import LinearRegression
model2 = LinearRegression()
model2.fit(inputs, outputs)
model1.fit(inputs, outputs)
scvresult = model1.predict([[2],[4],[8],[78],[97]])
lrresult = model2.predict([[2],[4],[8],[78],[97]]) 
print("SVC results:", scvresult)
print("Linear Regression results:", lrresult)
