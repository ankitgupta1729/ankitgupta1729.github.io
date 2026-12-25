---
slug: eigenvalues-eigenvectors
title: Eigenvalues and eigenvectors, seen and understood
subject: Linear algebra
unit: Eigenvalues
exams: gate, tifr, isi-cmi, cmi, jest
level: Beginner to exam level
summary: What a matrix does to space, which directions it leaves pointing the same way, how to find them, and the trace and determinant shortcuts that solve most exam questions in a line.
refs:
  - MIT OpenCourseWare 18.06: Linear Algebra (Gilbert Strang), lecture 21 | https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
  - 3Blue1Brown: Eigenvectors and eigenvalues (Essence of Linear Algebra) | https://www.3blue1brown.com/lessons/eigenvalues
  - NPTEL: Linear Algebra (IIT Madras) | https://nptel.ac.in/courses/111106051
  - Wikipedia: Eigenvalues and eigenvectors | https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors
sims:
  - matrix | What a matrix does, in 3D
---

## A matrix moves every vector

Multiply a vector by a matrix and you get another vector. If you do this to every point of the plane, the matrix **stretches, squashes, flips or turns** the whole plane. Most vectors get knocked off their original direction.

But some special directions don't turn at all: the matrix only stretches (or shrinks, or flips) vectors along them. Those are the **eigenvectors**, and the stretch factors are the **eigenvalues**:

$$A\mathbf{v} = \lambda \mathbf{v}, \qquad \mathbf{v} \neq \mathbf{0}.$$

Read it aloud: "A applied to v is just a number times v". The vector stays on its own line through the origin.

Turn the blue vector $\mathbf{v}$ below. The red arrow is $A\mathbf{v}$. For most directions the two point different ways. Find the directions where they line up: those are the eigenvectors (dashed).

```widget eigen
{"m":[2,1,1,2]}
```

For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ you should find two directions: along $(1, 1)$ the vector is stretched by 3, and along $(1, -1)$ it is left alone (stretched by 1).

## Finding them: the characteristic equation

$A\mathbf{v} = \lambda\mathbf{v}$ means $(A - \lambda I)\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$. A matrix can send a non-zero vector to zero only if it is **singular**, so

$$\det(A - \lambda I) = 0.$$

This is the **characteristic equation**. For an $n \times n$ matrix it is a polynomial of degree $n$, so there are $n$ eigenvalues, counted with multiplicity, possibly complex.

### Worked example

For $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$:

1. $\det\begin{pmatrix} 2-\lambda & 1 \\ 1 & 2-\lambda \end{pmatrix} = (2-\lambda)^2 - 1 = \lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3).$
2. So $\lambda = 1$ or $\lambda = 3$.
3. For $\lambda = 3$: solve $(A - 3I)\mathbf{v} = 0$, that is $-v_1 + v_2 = 0$, so $\mathbf{v} = (1, 1)$.
4. For $\lambda = 1$: $v_1 + v_2 = 0$, so $\mathbf{v} = (1, -1)$.

Any non-zero multiple of an eigenvector is also an eigenvector, so we usually give the simplest one.

## The shortcuts that win exam marks

For any square matrix, with eigenvalues $\lambda_1, \dots, \lambda_n$:

- $\lambda_1 + \lambda_2 + \dots + \lambda_n = \operatorname{trace}(A)$, the sum of the diagonal entries;
- $\lambda_1 \lambda_2 \cdots \lambda_n = \det(A)$.

For a $2 \times 2$ matrix that is everything: the eigenvalues are the roots of $\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0$. Above, trace 4 and determinant 3 give roots 1 and 3 in your head.

More facts that turn hard questions into one-liners:

| If A has eigenvalue λ (eigenvector v), then… | eigenvalue |
|---|---|
| $A^k$ | $\lambda^k$ (same v) |
| $A^{-1}$ (if A is invertible) | $1/\lambda$ |
| $A + cI$ | $\lambda + c$ |
| $cA$ | $c\lambda$ |
| $p(A)$ for a polynomial $p$ | $p(\lambda)$ |
| $A^T$ | same eigenvalues (different eigenvectors in general) |

And by matrix type:

- **Triangular (or diagonal) matrix:** the eigenvalues are the diagonal entries. No calculation needed.
- **Real symmetric matrix:** all eigenvalues are real, and eigenvectors for different eigenvalues are perpendicular.
- **Orthogonal (rotation) matrix:** every eigenvalue has $|\lambda| = 1$. A rotation of the plane by an angle that is not 0 or 180° has no real eigenvalues, because no direction survives.
- **Singular matrix:** 0 is an eigenvalue (because the determinant, the product of the eigenvalues, is 0).
- **Nilpotent matrix** ($A^k = 0$): all eigenvalues are 0.
- **Idempotent** ($A^2 = A$, a projection): eigenvalues are 0 or 1.
- **Every row sums to s:** then $s$ is an eigenvalue, with eigenvector $(1, 1, \dots, 1)$.

### Example: an instant answer

Find the eigenvalues of $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$.

The rank is 1, so two eigenvalues are 0. The trace is 3, so the third is 3. **Eigenvalues: 0, 0, 3.** (Also: every row sums to 3, confirming the eigenvector $(1,1,1)$.)

## Diagonalisation: why eigenvectors matter

If an $n \times n$ matrix has $n$ independent eigenvectors, put them as the columns of $P$ and the eigenvalues on the diagonal of $D$. Then

$$A = PDP^{-1}.$$

In the eigenvector "coordinates", the matrix just stretches each axis separately. This makes powers easy: $A^k = PD^kP^{-1}$, and $D^k$ only needs each diagonal entry raised to the power $k$. It's how we solve recurrences like Fibonacci, predict the long-run behaviour of Markov chains, and decouple systems of differential equations.

A matrix **fails** to be diagonalisable when an eigenvalue repeats but doesn't have enough independent eigenvectors. The standard example is $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$: eigenvalue 1 twice, but only one eigenvector direction, $(1, 0)$. Try it in the simulator: you'll find only one dashed line.

Two multiplicities, to keep apart:

- **algebraic multiplicity:** how many times $\lambda$ is a root of the characteristic polynomial;
- **geometric multiplicity:** how many independent eigenvectors it has (the dimension of the null space of $A - \lambda I$).

Always geometric ≤ algebraic, and the matrix is diagonalisable exactly when they are equal for every eigenvalue. Distinct eigenvalues guarantee this.

## Cayley–Hamilton

Every square matrix satisfies its own characteristic equation. For our example, $A^2 - 4A + 3I = 0$. Exams use this to find $A^{-1}$ or high powers without multiplying: from $A^2 = 4A - 3I$, multiplying by $A^{-1}$ gives $A^{-1} = \frac{1}{3}(4I - A)$.

## Test yourself

<details><summary>1. A 3×3 matrix has trace 6 and determinant 6, and one eigenvalue is 1. Find the others.</summary>

The other two have sum $6 - 1 = 5$ and product $6 / 1 = 6$, so they are **2 and 3**.
</details>

<details><summary>2. If 2 is an eigenvalue of A, what is an eigenvalue of A² − 3A + I?</summary>

$2^2 - 3(2) + 1 = $ **−1**.
</details>

<details><summary>3. Does the rotation by 90°, [[0, −1], [1, 0]], have real eigenvalues?</summary>

**No.** The characteristic equation is $\lambda^2 + 1 = 0$, so $\lambda = \pm i$. Geometrically, a quarter turn leaves no direction unchanged. Enter it in the simulator to see.
</details>

<details><summary>4. Is [[2, 1], [0, 2]] diagonalisable?</summary>

**No.** Eigenvalue 2 has algebraic multiplicity 2, but $A - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0\end{pmatrix}$ has rank 1, so only one independent eigenvector.
</details>
